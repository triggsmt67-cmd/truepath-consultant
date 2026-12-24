export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-entry w-full flex-1 flex flex-col relative">
      <div
        aria-hidden="true"
        className="page-progress fixed top-0 left-0 right-0 h-[2px] bg-primary z-50 origin-left pointer-events-none"
      />
      {children}
    </div>
  );
}
