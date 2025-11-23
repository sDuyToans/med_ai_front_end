import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Pill, Clock, AlertTriangle, FileText, Beaker } from 'lucide-react';

interface ExplanationCardProps {
  explanation: string;
}

const getIconForTitle = (title: string) => {
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('medication')) return <Pill className="h-5 w-5 text-primary-foreground" />;
  if (lowerTitle.includes('dosage')) return <Beaker className="h-5 w-5 text-primary-foreground" />;
  if (lowerTitle.includes('instructions') || lowerTitle.includes('frequency')) return <Clock className="h-5 w-5 text-primary-foreground" />;
  if (lowerTitle.includes('warning') || lowerTitle.includes('side effect')) return <AlertTriangle className="h-5 w-5 text-destructive" />;
  return <FileText className="h-5 w-5 text-primary-foreground" />;
};

export function ExplanationCard({ explanation }: ExplanationCardProps) {
    const parsedSections: { title: string; content: string }[] = [];
    const rawSections = explanation.split(/\n(?=\*\*)/); // Split by newlines followed by ** (markdown bold)

    rawSections.forEach(section => {
        const match = section.match(/\*\*(.*?)\*\*/);
        if (match) {
            const title = match[1];
            const content = section.substring(match[0].length).replace(/^:/, '').trim();
            if (title && content) {
                parsedSections.push({ title, content });
            }
        } else if (parsedSections.length > 0) {
            // Append to previous section if no title found
            parsedSections[parsedSections.length - 1].content += '\n' + section;
        } else {
            // No sections found, treat as single block
            if(section.trim()){
              parsedSections.push({ title: "Summary", content: section });
            }
        }
    });

    const renderContent = (content: string) => {
        return content.split('\n').map((line, index) => {
            line = line.trim();
            if (line.startsWith('*') || line.startsWith('-')) {
                return (
                    <li key={index} className="flex items-start text-base leading-relaxed">
                        <span className="text-primary-foreground mr-3 mt-1.5 font-bold">•</span>
                        <span>{line.substring(1).trim()}</span>
                    </li>
                );
            }
            if (line) {
                return <p key={index} className="text-base leading-relaxed">{line}</p>;
            }
            return null;
        });
    };

    return (
        <Card className="shadow-lg animate-in fade-in-50 duration-500 w-full text-left bg-primary/80 text-primary-foreground">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary-foreground/10 rounded-full">
                        <FileText className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-2xl font-headline">Your Prescription Explained</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {parsedSections.map((section, index) => (
                    <div key={index}>
                        <div className="flex items-center gap-2 mb-2">
                            {getIconForTitle(section.title)}
                            <h3 className="text-lg font-semibold font-headline">{section.title}</h3>
                        </div>
                        <ul className="space-y-2 list-none pl-0 ml-1">
                            {renderContent(section.content)}
                        </ul>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
