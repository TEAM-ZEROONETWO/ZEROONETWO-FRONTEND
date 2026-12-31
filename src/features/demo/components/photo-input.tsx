import type { ReactNode } from "react";

interface PhotoInputProps {
  /** 고른 사진을 화면에 바로 보여 줄 수 있는 주소로 넘긴다. 서버로 올리지는 않는다. */
  onSelect: (urls: string[]) => void;
  children: ReactNode;
  className?: string;
}

export function PhotoInput({ onSelect, children, className = "" }: PhotoInputProps) {
  return (
    <label className={`cursor-pointer has-focus-visible:outline-2 ${className}`}>
      <input
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          if (files.length > 0) onSelect(files.map((file) => URL.createObjectURL(file)));
          event.target.value = "";
        }}
      />
      {children}
    </label>
  );
}
