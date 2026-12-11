import { CallToActionDetail } from "./call_to_action";
import { ExpertiseActions } from "./expertise_actions";

type service_actions_props = { tone: "paper" | "secondary" };

export const ServiceActions = ({ tone }: service_actions_props) => (
  <ExpertiseActions tone={tone}>
    <CallToActionDetail>Zéro engagement</CallToActionDetail>
  </ExpertiseActions>
);
