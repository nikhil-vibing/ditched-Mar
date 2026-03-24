import { Icon } from "@iconify/react";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "~/components/ui/empty";

type Props = {
      icon?: string;
      title?: string;
      description?: string;
};

export function NoContent({ icon = "system-uicons:box-open", title = "No content", description }: Props) {
      return (
            <Empty>
                  <EmptyHeader>
                        <EmptyMedia variant="icon">
                              <Icon icon={icon} className="text-5xl" />
                        </EmptyMedia>
                        <EmptyTitle>{title}</EmptyTitle>
                        {description && <EmptyDescription>{description}</EmptyDescription>}
                  </EmptyHeader>

                  {/* <EmptyContent></EmptyContent> */}
                  {/**/}
                  {/* <Button variant="link" asChild className="text-muted-foreground" size="sm"> */}
                  {/*       <a href="#"> */}
                  {/*             View Planned Features <ArrowUpRightIcon className="ml-1 h-4 w-4" /> */}
                  {/*       </a> */}
                  {/* </Button> */}
            </Empty>
      );
}
