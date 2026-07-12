import Image from "next/image";

export default function SceneBreak() {
  return (
    <section className="scene-break">
      <Image
        src="/images/sunrise.png"
        alt="Nascer do sol visto da Praia do Rosa, Imbituba"
        fill
        sizes="100vw"
        style={{ objectFit: "cover" }}
      />
      <div className="scene-break-overlay">
        <p className="script">o dia começa devagar por aqui</p>
      </div>
    </section>
  );
}
