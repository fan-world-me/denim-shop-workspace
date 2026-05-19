import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { useListMessages, useSendMessage, getListMessagesQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, User as UserIcon, Store } from "lucide-react";
import { format } from "date-fns";

export default function Messages() {
  const { user, isAuthenticated } = useAuth();
  const [content, setContent] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const sendMessageMutation = useSendMessage();
  
  const { data: messages, refetch } = useListMessages(
    { userId: user?.id || "" },
    {
      query: {
        enabled: isAuthenticated && !!user?.id,
        queryKey: getListMessagesQueryKey({ userId: user?.id || "" }),
        refetchInterval: 5000, // Poll every 5s
      }
    }
  );

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current;
      scrollContainer.scrollTop = scrollContainer.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !user) return;

    sendMessageMutation.mutate(
      { data: { userId: user.id, content } },
      {
        onSuccess: () => {
          setContent("");
          refetch();
        }
      }
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <div className="mx-auto w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <UserIcon className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-display font-bold tracking-tight mb-4">Sign in required</h1>
        <p className="text-muted-foreground mb-8">
          Please sign in to chat with our stylists and support team about products, sizing, or your orders.
        </p>
        <Button asChild size="lg" className="rounded-none w-full h-12 uppercase tracking-wider font-semibold">
          <Link href="/login">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 max-w-4xl h-[calc(100vh-16rem)] min-h-[600px] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-bold uppercase tracking-tight">Messages</h1>
        <p className="text-muted-foreground">Chat with our denim experts</p>
      </div>

      <div className="flex-1 border border-border bg-card flex flex-col overflow-hidden shadow-sm">
        {/* Header */}
        <div className="h-16 border-b border-border bg-muted/30 px-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-full shrink-0">
            <Store className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">DenimHouse Support</h3>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
              Usually replies in a few hours
            </p>
          </div>
        </div>

        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6"
        >
          {messages?.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground p-8">
              <Store className="h-12 w-12 mb-4 opacity-20" />
              <p>Send a message to start the conversation.</p>
              <p className="text-sm mt-2 max-w-xs">Ask about sizing, restocks, or detailed product dimensions.</p>
            </div>
          ) : (
            messages?.map((msg) => {
              const isSeller = msg.fromSeller;
              return (
                <div key={msg.id} className={`flex ${isSeller ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] md:max-w-[70%] flex gap-3 ${isSeller ? 'flex-row' : 'flex-row-reverse'}`}>
                    
                    <div className="w-8 h-8 shrink-0 mt-auto">
                      {isSeller ? (
                        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                          <Store className="h-4 w-4" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 bg-muted text-foreground rounded-full flex items-center justify-center">
                          <UserIcon className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                    
                    <div className={`flex flex-col ${isSeller ? 'items-start' : 'items-end'}`}>
                      <div 
                        className={`px-4 py-3 text-sm ${
                          isSeller 
                            ? 'bg-muted text-foreground rounded-t-xl rounded-tr-xl rounded-br-xl' 
                            : 'bg-primary text-primary-foreground rounded-t-xl rounded-tl-xl rounded-bl-xl'
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-[10px] text-muted-foreground mt-1 mx-1">
                        {format(new Date(msg.createdAt), "MMM d, h:mm a")}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-muted/10 border-t border-border">
          <form onSubmit={handleSend} className="flex gap-2 relative">
            <Input
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Type your message..."
              className="h-12 rounded-none bg-background pr-12"
              disabled={sendMessageMutation.isPending}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="absolute right-1 top-1 h-10 w-10 rounded-none bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={!content.trim() || sendMessageMutation.isPending}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
