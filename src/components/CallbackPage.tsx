// A callback page is the URL where Auth0 redirects a user 
// after they have successfully authenticated 
// (or failed to authenticate) on the login page.

import { useAuth0 } from "@auth0/auth0-react";
import PageLayout from "./PageLayout";

const CallbackPage: React.FC = () => {
  const { error } = useAuth0();

  if (error) {
    return <div>Oops... {error.message}</div>;
  }

  return (
    <PageLayout>
      <h1>Call back Page</h1>
    </PageLayout>
  );
};
export default CallbackPage;
