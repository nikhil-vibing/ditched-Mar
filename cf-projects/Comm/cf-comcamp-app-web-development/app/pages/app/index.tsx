import { Icon } from "@iconify/react";
import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "~/components/ui/empty";

export default function Component() {
      return (
            <Empty className="bg-background">
                  <EmptyHeader>
                        <EmptyMedia variant="icon">
                              <Icon icon="streamline-emojis:construction" className="text-5xl" />
                        </EmptyMedia>
                        <EmptyTitle>Work in Progress</EmptyTitle>
                        <EmptyDescription className="text-muted-foreground">This page is currently being built. Some features may be missing or incomplete. Please check back soon.</EmptyDescription>
                  </EmptyHeader>

                  <EmptyContent></EmptyContent>

                  <Button variant="link" asChild className="text-muted-foreground" size="sm">
                        <a href="#">
                              View Planned Features <ArrowUpRightIcon className="ml-1 h-4 w-4" />
                        </a>
                  </Button>
            </Empty>
      );
}
