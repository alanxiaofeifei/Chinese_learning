import { Link } from "react-router";
import { Icon } from "./Icon.tsx";
import { Ui } from "./Ui.tsx";

export function ShadowLink({ lesson }: { lesson?: string }) {
  return <Link className="button shadow-entry" to={lesson ? "/shadow/lesson/" + lesson : "/shadow"}>
    <Icon name="repeat" />
    {lesson ? <Ui zh="跟读本课" en="Shadow this lesson" vi="Nói đuổi bài này" />
      : <Ui zh="影子跟读" en="Shadowing" vi="Nói đuổi" />}
  </Link>;
}
