import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useUsers() {
  return useQuery({
    queryKey: [api.users.list.path],
    // The default queryFn automatically handles JWT attachment via getQueryFn
  });
}
