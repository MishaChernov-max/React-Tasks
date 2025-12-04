import { UserProfile, type IUser } from "../UserProfile/UserProfile";

export type UserType = {
  users: IUser[];
};
export function Users({ users }: UserType) {
  return (
    <div className="flex column g-16">
      {users.map((user) => (
        <UserProfile user={user} />
      ))}
    </div>
  );
}
