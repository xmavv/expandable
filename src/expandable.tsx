import {
  ComponentPropsWithoutRef,
  createContext,
  Dispatch,
  PropsWithChildren,
  ReactElement,
  SetStateAction,
  useContext,
  useState,
} from "react";
import {ChevronDown, ChevronRight} from "lucide-react";
import "./styles/styles.css"

const ExpandableContext = createContext<{
  isExpanded: boolean;
  onExpand: Dispatch<SetStateAction<boolean>>;
} | null>(null);

export function useExpandable() {
  const value = useContext(ExpandableContext);
  
  if(!value)
    throw new Error("Expandable context is used outside it's provider!");

  return value;
}

interface ExpandableProps extends PropsWithChildren {
  expanded?: boolean;
}

export function Expandable({children, expanded = false}: ExpandableProps) {
  const [isExpanded, setIsExpanded] = useState(expanded);
  
  return (
    <ExpandableContext.Provider value={{isExpanded, onExpand: setIsExpanded}}>
      {children}
    </ExpandableContext.Provider>
  );
}

interface ExpandableContentProps
  extends PropsWithChildren,
      ComponentPropsWithoutRef<"div"> {
  expand: ReactElement;
}

function ExpandableContent({
  children,
  expand,
  ...rest
}: ExpandableContentProps) {
  const { isExpanded } = useExpandable();
  
  return (
    <div {...rest}>
      {children} {isExpanded && expand}
    </div>
  );
}

function ExpandableChevron() {
  const { isExpanded, onExpand } = useExpandable();

  return (
    <button
      onClick={() => onExpand(e => !e)}
      className="p-1 h-6 w-6 hover:bg-gray-200"
      title={isExpanded ? "Collapse" : "Expand"}
    >
      {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
    </button>
  );
}

Expandable.Content = ExpandableContent;
Expandable.Chevron = ExpandableChevron;