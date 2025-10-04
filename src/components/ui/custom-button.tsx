import { cn } from "@/lib/utils";

type CustomButtonProps = {
  children: React.ReactNode;
  as?: 'button' | 'a';
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function CustomButton({ children, as = 'button', className, ...props }: CustomButtonProps) {
  const Comp = as;
  return (
    <Comp className={cn("button", className)} {...props}>
      <div className="dots_border"></div>
      <span className="text_button">{children}</span>
    </Comp>
  );
}
