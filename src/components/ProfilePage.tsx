import { useAuth0 } from "@auth0/auth0-react";
import PageLayout from "./PageLayout";
import { Col, Container } from "react-bootstrap";

const ProfilePage: React.FC = () => {
  const { user, isAuthenticated, getAccessTokenSilently } = useAuth0();

  if (!isAuthenticated) {
    return <div>Not authenticated</div>;
  }

  if (!user) {
    return <div>No user profile</div>;
  }

  getAccessTokenSilently().then((token) => console.log("token", token)); //logs the access token to the console

  return (
    // Profile page layout and user information display
    <PageLayout>
      <Container className="text-center">
        {/* Information which are passed to the pageloadout page as props */}
        <h2 className="m-5">Profile Page</h2>
        <Col>
          {user?.picture && <img src={user.picture} alt={user.name} />}
          <h3>{user.name}</h3>
          <div className="mt-5">
            <p>
              <b>Given Name</b>: {user.given_name}
            </p>
            <p>
              <b>Nickname</b>: {user.nickname}
            </p>
            <p>
              <b>Email</b>: {user.email}
            </p>
          </div>
        </Col>
      </Container>
    </PageLayout>
  );
};

export default ProfilePage;

/**
 * const user = { name: "john", age: 30, email: "john@test.com" };

console.log(Object.keys(user));
// 👉 ["name", "age", "email"]
 
Object.keys(user).map((objKey) => {
  console.log(objKey, ":", user[objKey]);
});
// 👉 name : john
// 👉 age : 30
// 👉 email : john@test.com
 */
