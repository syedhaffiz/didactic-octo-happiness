import { Result, type ResultProps } from "antd";
import { useBrandTokens } from "../theme/useBrandTokens";
import noAccessDark from "../assets/illustrations/no-access-dark.svg";
import noAccessLight from "../assets/illustrations/no-access-light.svg";
import notFoundDark from "../assets/illustrations/not-found-dark.svg";
import notFoundLight from "../assets/illustrations/not-found-light.svg";
import wipDark from "../assets/illustrations/work-in-progress-dark.svg";
import wipLight from "../assets/illustrations/work-in-progress-light.svg";

// antd <Result> with the app's own status illustrations in the `icon` slot.
// Each illustration ships as a light and a dark SVG (src/assets/illustrations);
// the one matching the active theme is shown. Title / subtitle default per kind
// and can be overridden; everything else passes straight through to <Result>.

export type StatusKind = "wip" | "noAccess" | "notFound";

const KINDS: Record<StatusKind, { light: string; dark: string; title: string; subTitle: string }> = {
  wip: {
    light: wipLight,
    dark: wipDark,
    title: "Work in progress",
    subTitle: "We're still building this dashboard. Check back soon.",
  },
  noAccess: {
    light: noAccessLight,
    dark: noAccessDark,
    title: "No access",
    subTitle: "You don't have permission to view this page. Contact your administrator if you need access.",
  },
  notFound: {
    light: notFoundLight,
    dark: notFoundDark,
    title: "Page not found",
    subTitle: "The page you're looking for doesn't exist or may have moved.",
  },
};

type StatusResultProps = Omit<ResultProps, "icon" | "status"> & {
  kind: StatusKind;
  illustrationWidth?: number;
};

export const StatusResult = ({ kind, illustrationWidth = 260, title, subTitle, ...rest }: StatusResultProps) => {
  const { isDark } = useBrandTokens();
  const k = KINDS[kind];
  return (
    <Result
      icon={
        <img
          src={isDark ? k.dark : k.light}
          alt=""
          width={illustrationWidth}
          style={{ display: "block", margin: "0 auto", maxWidth: "100%", height: "auto" }}
        />
      }
      title={title ?? k.title}
      subTitle={subTitle ?? k.subTitle}
      {...rest}
    />
  );
};
