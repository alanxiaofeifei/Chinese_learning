// Workers Web Crypto 的 PBKDF2 单次上限为 100,000。每次设置都使用独立的随机盐。
// 保存版本、迭代次数和盐以便将来升级，不复用签名密钥，也不把密码写入 SQL。
const iterations = 100_000;
const version = "pbkdf2-sha256";
const encoder = new TextEncoder();

async function derive(password: string, salt: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bytes = await crypto.subtle.deriveBits({
    name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations,
  }, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}

export async function passwordHash(password: string) {
  const salt = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  return [version, iterations, salt, await derive(password, salt)].join("$");
}

export async function matches(password: string, stored?: string) {
  const [format, count, salt, expected] = (stored ?? "").split("$");
  // 不存在的用户名也做一次相同的派生，失败时一律返回同一条登录提示。
  const actual = await derive(password, salt ?? "000000000000000000000000");
  return format === version && count === String(iterations) && !!salt && expected?.length === actual.length &&
    crypto.subtle.timingSafeEqual(encoder.encode(actual), encoder.encode(expected));
}
