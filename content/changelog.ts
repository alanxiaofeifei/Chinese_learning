/** 教练的更新记录，按发布倒序。编号保持唯一，同一天可以更新多次。 */
export const changes = [
  {
    id: "1.1", date: "2026-12-25", title: "上课时，自己决定什么时候刷新",
    detail: "旧页面加载不到新版文件时，会提示“有新版本”。可以先聊完，再点刷新。以后每次更新都会在这里写清楚怎么用。",
    to: "/", action: "回到今晚",
  },
];

export const latestChange = changes[0]!.id;
