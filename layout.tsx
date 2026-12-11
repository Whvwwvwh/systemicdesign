import SubNav from '@/components/SubNav';
export default function L({ children }: { children: React.ReactNode }) {
  return (<><SubNav label="Le framework" items={[["Vue d'ensemble", '/framework'], ['Les 4 phases', '/framework/phases'], ['Les activités', '/framework/activites'], ['Les 6 principes', '/framework/principes'], ['Les 4 rôles', '/framework/roles'], ['Le toolkit', '/framework/toolkit']]} />{children}</>);
}
