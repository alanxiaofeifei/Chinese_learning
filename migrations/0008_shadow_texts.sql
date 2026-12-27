-- 课文只在师生打开跟读书架时读取。分句保存后固定，录音按课文和句子序号定位。
CREATE TABLE shadow_texts (
  id TEXT PRIMARY KEY NOT NULL,
  owner TEXT NOT NULL CHECK (owner IN ('coach', 'learner')),
  title TEXT NOT NULL,
  lines TEXT NOT NULL CHECK (json_valid(lines) AND json_type(lines) = 'array' AND json_array_length(lines) > 0),
  created_at TEXT NOT NULL
);
