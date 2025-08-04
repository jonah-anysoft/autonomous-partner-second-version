import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-[family-name:var(--font-geist-sans)]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-muted-foreground">
              Your App Will Be Here
            </h1>
            <p className="text-lg text-muted-foreground">
              AI will build your custom application using this Next.js template with 46+ Shadcn UI components.
            </p>
          </div>

          <Card className="text-left">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
              <CardDescription>
                AI handles all the development work for you
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">1. Describe your app</h3>
                <p className="text-sm text-muted-foreground">
                  Tell the AI what kind of application you want to build
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">2. AI builds your app</h3>
                <p className="text-sm text-muted-foreground">
                  AI automatically creates pages, components, and features using the 46+ UI components
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3. Deploy and iterate</h3>
                <p className="text-sm text-muted-foreground">
                  Your custom application is ready to deploy, with AI handling updates and improvements
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-sm text-muted-foreground">
            <p>
              This template provides AI with TypeScript, Tailwind CSS, and all the Shadcn UI components needed to build your app.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
