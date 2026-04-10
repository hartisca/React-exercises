type InputFilterProps = {
  query: string,
  setQuery: (value: string) => void; //Tipamos como función
}

export const InputFilter = ({query, setQuery}: InputFilterProps) => {

  return (
    <>
      <div className="flex gap-3 items-center">
        <label>Buscar Productos</label>
        <input
          type="text"
          className="border rounded-md p-0.5 outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
    </>
  );
};
