export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav>Education | Skills</nav>

      {children}
    </div>
  );
}
