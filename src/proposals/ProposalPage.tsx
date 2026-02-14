import NotFound from "@/pages/NotFound";
import { getProposalBySlug } from "@/proposals/registry";
import { useParams } from "react-router-dom";

const ProposalPage = () => {
  const { proposalSlug } = useParams();

  if (!proposalSlug) {
    return <NotFound />;
  }

  const proposal = getProposalBySlug(proposalSlug);
  if (!proposal) {
    return <NotFound />;
  }

  const ProposalComponent = proposal.component;
  return <ProposalComponent />;
};

export default ProposalPage;
