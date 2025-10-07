"use client";
import { Search, SearchIcon, X } from "lucide-react";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
interface Props {
  handleSearch: (data: string) => void;
}
const SearchComponents = ({ handleSearch }: Props) => {
  const [formData, setFormData] = useState({
    search: "",
  });
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { search } = formData;

    // VALIDACIÓN CLAVE: Trim y verificación
    const trimmedSearch = search.trim();

    // 1. Si el campo está vacío después de limpiar espacios,
    //    llama directamente a la función de reset.
    if (trimmedSearch.length === 0) {
      handleResetFilters();
      return;
    }

    // 2. Si tiene contenido, procede con la búsqueda
    handleSearch(trimmedSearch);
  };

  // ... (handleChange y handleResetFilters se mantienen igual, pero mejorando el reset)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleResetFilters = () => {
    const currentParams = new URLSearchParams(searchParams.toString());
    currentParams.delete("search");
    currentParams.delete("status");

    // Sincronizar el estado local del input con la URL reseteada
    setFormData({ search: "" });

    const newQuery = currentParams.toString();
    const pathname = window.location.pathname;

    // Aquí ya no necesitas el if (newQuery !== "") porque URLSearchParams
    // hace el trabajo. Si newQuery es vacío, la URL será limpia.
    router.replace(`${pathname}${newQuery ? "?" + newQuery : ""}`);
    handleSearch(""); 
  };

  // Sincronizar el estado local (formData) con la URL al cargar
  useEffect(() => {
    const currentSearch = searchParams.get("search") || "";
    setFormData({ search: currentSearch });
  }, [searchParams]); // Se ejecuta cuando los parámetros de la URL cambian
  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
      <InputGroup>
        {formData.search.length > 1 && (
          <InputGroupAddon>
            <InputGroupButton
              aria-label="Delete"
              title="Delete"
              size="icon-xs"
              type="button"
              onClick={handleResetFilters}
            >
              <X />
            </InputGroupButton>
          </InputGroupAddon>
        )}
        <InputGroupInput
          placeholder="Search..."
          name="search"
          id="search"
          value={formData.search}
          onChange={handleChange}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Search"
            title="Search"
            size="icon-xs"
            type="submit"
          >
            <SearchIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {/* <Input
        type="text"
        name="search"
        id="search"
        placeholder="Buscar..."
        value={formData.search}
        onChange={handleChange}
        
      /> 
      <Button type="submit" size="icon" className="btn-poseidon">
        <Search />
      </Button>*/}
    </form>
  );
};

export default SearchComponents;
