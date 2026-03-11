import { DevTreeInput } from "../components/DevTreeInput";
import { social } from "../data/social";
import { useState } from "react";

export default function LinkTreeViews() {
  const [devTreeLinks, setDevTreeLinks] = useState(social);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedLinks = devTreeLinks.map((link) =>
      link.name === e.target.name ? { ...link, url: e.target.value } : link,
    );
    console.log(updatedLinks);
    setDevTreeLinks(updatedLinks);
  };

  const handleEnabledChange = (Network: string) => {
    const updatedLinks = devTreeLinks.map((link) => {
      if (link.name === Network) {
        return { ...link, enabled: !link.enabled };
      }
      return link;
    });
    setDevTreeLinks(updatedLinks);
  };

  
  return (
    <>
      <div className="space-y-5">
        {devTreeLinks.map((item) => (
          <DevTreeInput
            key={item.name}
            item={item}
            handleUrlChange={handleUrlChange}
            handleEnabledChange={handleEnabledChange}
          />
        ))}
      </div>
    </>
  );
}
