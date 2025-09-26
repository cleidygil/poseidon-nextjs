import { Search } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const SearchClients = () => {
  return (
    <div className="flex w-full items-center gap-2">
      <Input type="search" placeholder="Buscar clientes..." />
      <Button type="submit" size="icon" className="btn-poseidon">
        <Search />
      </Button>
    </div>
  );
};

export default SearchClients;
