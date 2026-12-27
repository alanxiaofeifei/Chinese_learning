import { CLIPS, SOURCES, type ClipId } from "../../content/listeningClips.ts";
import { Ui } from "../components/Ui.tsx";

const licenses = {
  "CC BY 3.0": "by/3.0",
  "CC BY 4.0": "by/4.0",
  "CC BY-SA 3.0": "by-sa/3.0",
};

/** 听之前也能查看署名。外链只在点开后访问。 */
export function Source({ id }: { id: ClipId }) {
  const { start, end, source } = CLIPS[id];
  const { title, author, commons, youtube, license } = SOURCES[source]!;
  return (
    <details className="listen-source">
      <summary><Ui inline zh="来源" en="Source" vi="Nguồn" /> · {author} · {license}</summary>
      <p><a href={"https://commons.wikimedia.org/?curid=" + commons} target="_blank" rel="noreferrer">{title}</a></p>
      {youtube ? (
        <>
          <a href={"https://www.youtube.com/watch?v=" + youtube + "&t=" + Math.floor(start) + "s"} target="_blank" rel="noreferrer">
            YouTube · {start}–{end} s ↗
          </a>
          <p><Ui zh="原片节选，缩放、调音量并转码。文字按原声整理，可能与片中字幕略有差别。" en="Trimmed, resized, volume adjusted and transcoded. The transcript follows the audio and may differ from the original captions." vi="Đã trích đoạn, đổi kích thước, chỉnh âm lượng và chuyển mã. Lời ghi theo âm thanh nên có thể khác phụ đề gốc." /></p>
        </>
      ) : (
        <p><Ui zh="iSimplifiedChinese 词条录音。原始 Ogg、转码 MP3、音量和音高图均按原许可分享。" en="iSimplifiedChinese recording. Original Ogg, MP3 conversion, waveform and pitch plot share the same license." vi="Bản ghi từ iSimplifiedChinese. Tệp Ogg gốc, bản MP3, dạng sóng và đồ thị cao độ đều theo giấy phép gốc." /></p>
      )}
      <a href={"https://creativecommons.org/licenses/" + licenses[license] + "/"} target="_blank" rel="noreferrer">{license} ↗</a>
    </details>
  );
}

export function Reading() {
  return (
    <details className="listen-notes">
      <summary><Ui inline zh="跟教练练一遍 · 发音资料" en="Practice and references" vi="Cách luyện và tài liệu" /></summary>
      <p><Ui zh="先听原速，再用慢放找出漏听的音，最后回到原速跟说。语速、地区和重音都会影响听感。听懂关键信息，就可以换自己的说法。" en="Start at full speed, slow down to find a missed sound, then shadow at normal speed. Region, speed and emphasis all matter. Catch the key information and reply in your own words." vi="Nghe tốc độ thường, nghe chậm để tìm âm bỏ sót rồi nói theo ở tốc độ ban đầu. Giọng vùng miền, tốc độ và trọng âm đều có ảnh hưởng. Nắm ý chính rồi đáp lại bằng lời của bạn." /></p>
      <p><Ui zh="教练说两遍「周五发第一批」，每次只换一个重音。再说「展览馆」和「纸老虎」，试着按词分组。三个三声连在一起，分组会影响变调。" en="Ask your coach to shift the stress in 周五发第一批. Then compare 展览馆 and 纸老虎. With three third tones, grouping can affect tone changes." vi="Nhờ người hướng dẫn thay đổi trọng âm trong 周五发第一批. Sau đó so sánh 展览馆 với 纸老虎. Khi ba thanh 3 đi liền nhau, cách chia cụm có thể làm thay đổi biến điệu." /></p>
      <ul>
        <li><a href="https://opentext.ku.edu/tingyiting/chapter/lesson22/" target="_blank" rel="noreferrer"><Ui inline zh="三声变调" en="Third tones" vi="Biến điệu thanh 3" /> · KU 22</a></li>
        <li><a href="https://opentext.ku.edu/tingyiting/chapter/lesson23/" target="_blank" rel="noreferrer"><Ui inline zh="一和不" en="Tones of 一 and 不" vi="Thanh điệu của 一 và 不" /> · KU 23</a></li>
        <li><a href="https://opentext.ku.edu/tingyiting/chapter/lesson18/" target="_blank" rel="noreferrer"><Ui inline zh="儿化" en="Erhua" vi="Âm uốn lưỡi 儿" /> · KU 18</a></li>
        <li><a href="https://www.isca-archive.org/interspeech_2025/sun25e_interspeech.html" target="_blank" rel="noreferrer"><Ui inline zh="自然口语中的轻声" en="Neutral tone in speech" vi="Thanh nhẹ trong lời nói" /> · Sun 等 (2025)</a></li>
        <li><a href="https://doi.org/10.1159/000453082" target="_blank" rel="noreferrer"><Ui inline zh="重音和分组" en="Focus and boundaries" vi="Trọng âm và chia cụm" /> · Wang 等 (2017)</a></li>
      </ul>
    </details>
  );
}
