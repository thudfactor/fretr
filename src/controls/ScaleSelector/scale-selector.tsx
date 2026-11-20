import { type Notes, type ScaleSlug } from "@/context";
import { notes, getScaleList } from "@/context/scales";
import { Select } from "../Select";

interface ScaleSelectorProps {
  root: Notes;
  scale: ScaleSlug;
  handleChange: (root: Notes, scale: ScaleSlug) => void;
  className?: string;
}

export function ScaleSelector({
  root,
  scale,
  className,
  handleChange,
}: ScaleSelectorProps) {
  function swapRoot(newRoot: Notes) {
    handleChange(newRoot, scale);
  }

  function swapScale(newScale: ScaleSlug) {
    handleChange(root, newScale);
  }

  const rootOptions = notes.map((v) => {
    return { name: v, slug: v };
  });

  return (
    <div className={className}>
      <Select
        value={root}
        options={rootOptions}
        name="root"
        label="Root"
        onChange={(e) => swapRoot(e.currentTarget.value as Notes)}
      />
      <Select
        value={scale}
        options={getScaleList()}
        name="scale"
        label="Scale"
        onChange={(e) => swapScale(e.currentTarget.value as ScaleSlug)}
      />
    </div>
  );
}
