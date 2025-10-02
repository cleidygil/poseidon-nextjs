import { Search } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
interface Props{
  handleSearch: ()=>void
}
const SearchClients = ({handleSearch}:Props) => {
  return (
    <div className="flex w-full items-center gap-2">
      <Input type="search" placeholder="Buscar clientes..." />
      <Button type="submit" size="icon" className="btn-poseidon" onClick={handleSearch}>
        <Search />
      </Button>
    </div>
  );
};

export default SearchClients;
