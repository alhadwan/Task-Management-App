import PageLayout from "./PageLayout";
import TodoList from "./TodoList";

const DashboardPage: React.FC = () => {
  return (
    <PageLayout>
        {/* Information which are passed to the pageloadout page as props */}
         <h2 className="m-5 text-center">Dashboard</h2>
        <TodoList />
    </PageLayout>
  );
};
export default DashboardPage;
