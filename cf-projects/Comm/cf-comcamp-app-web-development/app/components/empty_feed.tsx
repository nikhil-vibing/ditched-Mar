import { Icon } from "@iconify/react";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from "~/components/ui/empty";

export default function EmptyFeed() {
      return (
            <Empty className="bg-background">
                  <EmptyHeader>
                        <EmptyMedia variant="icon">
                              <Icon icon="streamline-emojis:construction" className="text-5xl" />
                        </EmptyMedia>

                        <EmptyTitle>No Feed available</EmptyTitle>

                        <EmptyDescription className="text-muted-foreground">Add some feeds and visit again.</EmptyDescription>
                  </EmptyHeader>
            </Empty>
      );
}
