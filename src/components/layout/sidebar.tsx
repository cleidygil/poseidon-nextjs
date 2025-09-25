import { NextPage } from 'next'

interface Props {
    // Aquí puedes definir las props que necesita tu Sidebar
    items: string[];
}

const Sidebar: NextPage<Props> = ({ items }) => {
  return (
    <div className="sidebar">
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar