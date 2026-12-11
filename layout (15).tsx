import SubNav from '@/components/SubNav';
export default function L({ children }: { children: React.ReactNode }) {
  return (<><SubNav label="Comprendre" items={[['Les bases', '/comprendre'], ["Un système, c'est quoi ?", '/comprendre/systeme'], ['Simple ou complexe', '/comprendre/complexite'], ['Les leviers', '/comprendre/leviers']]} />{children}</>);
}
