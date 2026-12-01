import type { ComponentType, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface IconProps {
  icon: IconComponent;
  size?: number | string;
  className?: string;
  ariaLabel?: string;
}

export default function Icon({
  icon: Icon,
  size = 20,
  className = "",
  ariaLabel,
}: IconProps) {
  const sizeStr = String(size);
  const props: SVGProps<SVGSVGElement> = {
    width: sizeStr,
    height: sizeStr,
    className: `shrink-0 ${className}`,
    "aria-hidden": ariaLabel ? undefined : true,
  };

  if (ariaLabel) {
    props["aria-label"] = ariaLabel;
  }

  return <Icon {...props} />;
}
