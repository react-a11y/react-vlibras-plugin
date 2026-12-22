import ReactVLibras from "react-vlibras-plugin";
import NucleusReact, { NucleusBox, NucleusCode } from "nucleus-react-js";
import { configApp } from "./App.config";
import "./App.scss";

const positions = ["left", "right", "top", "bottom", "top-left", "top-right", "bottom-left", "bottom-right"];
const avatars = ["guga", "icaro", "hosana", "random"];

function Options({ label, values }: { label: string; values: string[] }) {
  return (
    <ul className="options" aria-label={label}>
      {values.map((value) => (
        <li key={value}>
          <code>{value}</code>
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <>
      {/* Outside the nucleus layout: the widget is fixed on screen and must not take a grid slot */}
      <ReactVLibras />
      <NucleusReact config={configApp}>
      <NucleusBox className="example" title="Usage">
        <p>
          Add the component once, anywhere in your app. The VLibras button shows up on the side of the
          screen and translates the page content into Libras.
        </p>
        <NucleusCode language="tsx">{`import ReactVLibras from 'react-vlibras-plugin'

<ReactVLibras />`}</NucleusCode>
      </NucleusBox>

      <NucleusBox className="example" title="Prop position">
        <p>
          Where the widget button is placed on the screen. Default: <code>right</code>.
        </p>
        <NucleusCode language="tsx">{`<ReactVLibras position="left" />`}</NucleusCode>
        <Options label="Position options" values={positions} />
      </NucleusBox>

      <NucleusBox className="example" title="Prop avatar">
        <p>
          The avatar that signs the translation. Default: <code>guga</code>.
        </p>
        <NucleusCode language="tsx">{`<ReactVLibras avatar="hosana" />`}</NucleusCode>
        <Options label="Avatar options" values={avatars} />
      </NucleusBox>

      <NucleusBox className="example" title="Prop opacity">
        <p>
          Opacity of the widget button, from <code>0</code> to <code>1</code>. Default: <code>1</code>.
        </p>
        <NucleusCode language="tsx">{`<ReactVLibras opacity={0.8} />`}</NucleusCode>
      </NucleusBox>
      </NucleusReact>
    </>
  );
}

export default App;
