
type ButtonProps = {
  text: string;
  onClick: () => void;
};

const Button = ({ text, onClick }: ButtonProps) => {
  return (
    <button className="button-14" role="button" onClick={onClick}>
      <div className="button-14-top">
        <span className="text-base font-bold">{text}</span>
      </div>
      <div className="button-14-bottom"></div>
      <div className="button-14-base"></div>
    </button>

  );
};

export default Button;
