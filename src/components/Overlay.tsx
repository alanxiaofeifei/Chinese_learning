import { useText } from "./Ui.tsx";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { Icon } from "./Icon.tsx";

/** 弹窗打开时把焦点留在里面，关闭或按 Esc 时交还给原来的按钮。 */
export function Overlay({ label, className, onClose, children }: {
  label: string; className: string; onClose: () => void; children: ReactNode;
}) {
  const text = useText();
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-initial-focus]")?.focus();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return (
    <dialog ref={ref} aria-label={label} className={"overlay " + className}
      closedby="any" onCancel={(e) => {
        // 校对弹窗也能从练习里打开。按 Esc 只关闭最上层。
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}>
      <div>
        <div className="overlay-tools">
          <button type="button" className="close-dialog" aria-label={text("关闭", "Close", "Đóng")} onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
