import { Header, Footer, FretBoard, Instruction } from "./components";

function App() {
  return (
    <div className="absolute inset-0 flex flex-col bg-page text-ink text-thud-md">
      <Header className="px-thud-xs py-thud-2xs bg-masthead text-masthead-ink" />
      <main className="flex-full">
        <FretBoard className="p-thud-xs bg-neck text-neck-ink border-y border-neck-edge" />
        <Instruction />
      </main>
      <Footer className="p-thud-xs bg-masthead text-masthead-ink" />
    </div>
  );
}

export default App;
