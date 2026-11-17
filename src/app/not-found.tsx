import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-offwhite text-center px-4 py-24">
      <h1 className="text-8xl font-bold font-titulo text-primary">404</h1>
      <p className="text-2xl md:text-3xl font-sans text-secondary mt-4">
        Página Não Encontrada
      </p>
      <p className="mt-6 text-lg text-gray-600">
        A página que você está procurando não existe ou foi movida.
      </p>
      <Link
        href="/"
        className="mt-10 px-6 py-3 bg-primary text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
      >
        Voltar para a Home
      </Link>
    </div>
  );
}
