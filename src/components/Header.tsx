import type { ItemsType } from "../types";

type HeaderProps = {
  items: ItemsType[];
};

function Header(props: HeaderProps) {
  return (
    <header>
      {props.items.map((elem) => (
        <div>{elem.name}</div>
      ))}
    </header>
  );
}

export default Header;
