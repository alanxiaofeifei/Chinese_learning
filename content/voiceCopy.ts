import type { Line } from "./types.ts";

export const monthlyPrompt: Line = {
  zh: "说说最近让你印象最深的一件事。当时发生了什么？你怎么做的？现在回头看呢？",
  en: "What stood out to you recently? What happened, what did you do and how do you see it now?",
  vi: "Gần đây, việc gì khiến bạn nhớ nhất? Chuyện gì đã xảy ra, bạn đã làm gì và bây giờ bạn nghĩ sao?",
};

export const consent: Line = {
  zh: "只有登录的教练和学员能听到。录完先在这台设备试听，点保存后才上传到 Cloudflare R2 私有存储。以后回到这里点“删除录音”，文件就会从存储里删除。请避开姓名和单位信息。",
  en: "Only the signed-in coach and learner can listen. Preview on this device. Save uploads the file to private Cloudflare R2 storage. Return here and choose Delete recording to remove the file from storage. Leave out names and workplace details.",
  vi: "Chỉ người hướng dẫn và học viên đã đăng nhập mới nghe được. Bạn có thể nghe thử trên thiết bị này. Chỉ khi bấm Lưu, tệp mới được tải lên kho riêng Cloudflare R2. Quay lại đây và chọn Xóa bản ghi để xóa hẳn tệp khỏi kho. Đừng nêu tên riêng hay thông tin nơi làm việc.",
};

export const voiceMessages = {
  wechat: {
    zh: "微信里可能录不了音。点右上角菜单，选择在浏览器打开。",
    en: "In WeChat, use the top-right menu and open this page in your browser to record.",
    vi: "Trong WeChat, mở menu góc trên bên phải rồi chọn mở bằng trình duyệt để thu âm.",
  },
  unsupported: {
    zh: "这个浏览器无法录音。请在系统浏览器里打开，或换新版 Safari、Chrome。",
    en: "Recording is unavailable here. Open in your system browser or a recent Safari or Chrome.",
    vi: "Không thể thu âm ở đây. Hãy dùng trình duyệt mặc định hoặc phiên bản Safari, Chrome mới.",
  },
  permission: {
    zh: "麦克风没能启动。请检查浏览器的麦克风权限，再试一次。",
    en: "Could not start recording. Check your microphone permission and try again.",
    vi: "Không bật được micrô. Hãy kiểm tra quyền dùng micrô rồi thử lại.",
  },
  short: {
    zh: "没录到完整的声音。再录一次吧。",
    en: "The recording was too short. Please try again.",
    vi: "Bản ghi quá ngắn. Hãy thử thu lại.",
  },
  conflict: {
    zh: "录音已变动、空间不足或正在上传。先核对页面上的录音。",
    en: "The recording changed, storage is full or an upload is in progress. Check the saved recording first.",
    vi: "Bản ghi đã đổi, kho đã đầy hoặc tệp đang tải lên. Hãy kiểm tra bản đã lưu trước.",
  },
  failed: {
    zh: "没有确认保存成功。试听还在，请检查网络，核对后再试。",
    en: "Save could not be confirmed. Your preview is here. Check the connection and try again.",
    vi: "Chưa xác nhận lưu thành công. Bản nghe thử vẫn còn. Hãy kiểm tra mạng và thử lại.",
  },
  busy: {
    zh: "请先结束另一段录音。",
    en: "Finish the other recording first.",
    vi: "Hãy kết thúc bản ghi kia trước.",
  },
  missing: {
    zh: "暂时无法播放，请检查网络或刷新。",
    en: "Cannot play right now. Check your connection or refresh.",
    vi: "Chưa thể phát. Hãy kiểm tra mạng hoặc tải lại trang.",
  },
  deleted: {
    zh: "已从存储中删除录音。",
    en: "Recording deleted from storage.",
    vi: "Đã xóa bản ghi khỏi kho.",
  },
  saved: {
    zh: "录音已保存，两个人都能听。",
    en: "Saved. You can both listen now.",
    vi: "Đã lưu. Cả hai đều có thể nghe.",
  },
  removeFailed: {
    zh: "删除未确认，请检查录音是否还在。",
    en: "Deletion could not be confirmed. Check if the recording is still there.",
    vi: "Chưa xác nhận xóa thành công. Hãy kiểm tra xem bản ghi còn không.",
  },
} satisfies Record<string, Line>;
