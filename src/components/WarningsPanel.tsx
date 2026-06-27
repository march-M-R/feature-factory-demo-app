type WarningSeverity = "critical" | "warning" | "info";

type Warning = {
  id: number;
  severity: WarningSeverity;
  title: string;
  message: string;
  nextAction: string;
};

const factoryRunId = "48ca2d38";

const warnings: Warning[] = [
  {
    id: 1,
    severity: "critical",
    title: "Missing input",
    message: "A Canvas node is missing a required input before execution.",
    nextAction: "Connect a valid input to the node before running the canvas.",
  },
  {
    id: 2,
    severity: "warning",
    title: "Incomplete configuration",
    message: "Execution may fail because one or more settings are incomplete.",
    nextAction: "Open the node settings and complete the highlighted fields.",
  },
  {
    id: 3,
    severity: "info",
    title: "No output connected",
    message: "This node currently has no output connection.",
    nextAction: "Connect the output if another step depends on this result.",
  },
];

const severityLabels: Record<WarningSeverity, string> = {
  critical: "Critical",
  warning: "Warning",
  info: "Info",
};

export default function WarningsPanel() {
  const groupedWarnings = warnings.reduce<Record<WarningSeverity, Warning[]>>(
    (groups, warning) => {
      groups[warning.severity].push(warning);
      return groups;
    },
    { critical: [], warning: [], info: [] }
  );

  return (
    <section className="panel warning-panel">
      <p className="panel-label">#5705 · AI generated PoC · Run {factoryRunId}</p>
      <h2>Canvas Warnings</h2>
      <p>
        Warnings are now grouped by severity with plain-language explanations
        and next-step guidance.
      </p>

      <div className="warning-groups">
        {(Object.keys(groupedWarnings) as WarningSeverity[]).map((severity) => {
          const items = groupedWarnings[severity];

          if (items.length === 0) return null;

          return (
            <div className={"warning-group " + severity} key={severity}>
              <div className="warning-group-header">
                <span>{severityLabels[severity]}</span>
                <strong>{items.length}</strong>
              </div>

              <ul>
                {items.map((warning) => (
                  <li key={warning.id}>
                    <h3>{warning.title}</h3>
                    <p>{warning.message}</p>
                    <small>{warning.nextAction}</small>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
