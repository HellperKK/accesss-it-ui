import "./colorPicker.scss"

type Props = {
  className?: string,
  value: string;
  onChange: (value: string) => void
};

export function ColorPicker({ onChange, value, className}:Props) {
  return <input type="color" value={value} className={`color-picker ${className ?? ""}`} onChange={e => onChange(e.target.value)}/>;
}