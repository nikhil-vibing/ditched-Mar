import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QueryTiersWithMembership } from "~/services/queries/tiers";
import { subscribeTier } from "~/services/mutations/tiers";
import { Button } from "~/components/ui/button";

export default function Component() {
      const queryClient = useQueryClient();

      const tiersQueryOptions = QueryTiersWithMembership();

      const tiersQuery = useQuery(tiersQueryOptions);

      const subscribeMutation = useMutation({
            mutationFn: subscribeTier,
            onSuccess: () => {
                  queryClient.invalidateQueries({ queryKey: tiersQueryOptions.queryKey });
            },
      });

      if (tiersQuery.isLoading) return <div className="p-4">Loading tiers…</div>;
      if (tiersQuery.isError) {
            return <div className="p-4 text-red-500">Failed to load tiers</div>;
      }

      const handleSubscribe = (tier_id: string) => {
            subscribeMutation.mutate(tier_id);
      };

      return (
            <div className="p-4 max-w-xl mx-auto">
                  <h2 className="text-2xl font-semibold mb-4">Tiers</h2>
                  <ul className="space-y-3">
                        {tiersQuery.data?.tiers.map((tier) => {
                              const isPending = subscribeMutation.isPending && subscribeMutation.variables === tier.id;

                              return (
                                    <li key={tier.id} className="flex items-center justify-between border rounded px-4 py-2 bg-secondary/50">
                                          <div>
                                                <div className="font-medium">{tier.name}</div>
                                                <div className="text-xs text-muted-foreground">₹{tier.inr_price}</div>
                                          </div>
                                          <Button variant={tier.membership ? "default" : "outline"} disabled={tier.membership || isPending} onClick={() => handleSubscribe(tier.id)}>
                                                {tier.membership ? "Subscribed" : isPending ? "Subscribing…" : "Subscribe"}
                                          </Button>
                                    </li>
                              );
                        })}
                  </ul>
            </div>
      );
}
