import "./UserProfile.css";
export interface IUser {
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
}
export type UserType = {
  user: IUser;
};
export function UserProfile({ user }: UserType) {
  const { name, email, avatarUrl, bio } = user;
  return (
    <div className="profile">
      <div className="flex items-start g-16">
        <img src={avatarUrl} alt="User Profile" />
        <div className="flex column g-6">
          <h2>{name}</h2>
          <h5 className="gray-color">{email}</h5>
          <p className="bio-text">{bio}</p>
        </div>
      </div>
    </div>
  );
}
