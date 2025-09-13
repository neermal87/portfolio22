import { author } from '@/lib/content/portfolio';

import { Sidebar, SocialLink } from '@/components';

const Email = () => {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=cnirmal811@gmail.com`;

  return (
    <Sidebar side="right">
      <SocialLink
        href={gmailUrl}
        className="[writing-mode:vertical-lr] font-mono tracking-widest text-xs"
      >
        {author.email || 'cnirmal811@gmail.com'}
      </SocialLink>
    </Sidebar>
  );
};

export default Email;
