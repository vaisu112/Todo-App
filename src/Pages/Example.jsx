import useFetch from "../hooks/useFetch"


function Example() {
   const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");
  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;
  return (
   <div>
      <h1>User List</h1>
      {data?.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  )
}

export default Example