type Props = {
  title: string;
  children: React.ReactNode;
};

const Cardss = ({ title, children }: Props) => {
  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-700 p-6 hover:border-green-500 transition">

      <p className="text-sm text-gray-400">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-3">
        {children}
      </h2>

    </div>
  );
};

export default Cardss;