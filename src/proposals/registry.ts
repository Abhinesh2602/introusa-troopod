import SilhouetteProposalPage from "@/proposals/silhouette/pages/Index";
import { ComponentType } from "react";

type ProposalDefinition = {
  slug: string;
  component: ComponentType;
};

const proposals: ProposalDefinition[] = [
  {
    slug: "silhouette",
    component: SilhouetteProposalPage,
  },
];

const proposalMap = new Map(proposals.map((proposal) => [proposal.slug, proposal]));

export function getProposalBySlug(slug: string) {
  return proposalMap.get(slug.toLowerCase());
}

export { proposals };
