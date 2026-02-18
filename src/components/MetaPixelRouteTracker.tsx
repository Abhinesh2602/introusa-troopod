import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackMetaPageView } from "@/lib/metaPixel";

const MetaPixelRouteTracker = () => {
  const location = useLocation();

  useEffect(() => {
    trackMetaPageView();
  }, [location.pathname, location.search, location.hash]);

  return null;
};

export default MetaPixelRouteTracker;
