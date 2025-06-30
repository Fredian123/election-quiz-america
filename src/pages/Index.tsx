
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Vote, SquareCheck, Check } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-red-600 p-4 rounded-full">
              <Vote className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 bg-clip-text text-transparent">
            Questionnaire Élection Américaine 2024
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Créez et participez à des sondages interactifs sur l'élection présidentielle américaine. 
            Découvrez les tendances et partagez vos prédictions !
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl">
            <CardHeader className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <SquareCheck className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-blue-800">Créer un Questionnaire</CardTitle>
              <CardDescription className="text-gray-600">
                Créez votre propre sondage sur l'élection avec des questions personnalisées
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link to="/create-questionnaire">
                <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 text-lg">
                  Créer un Sondage
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-200 hover:border-red-400 transition-all duration-300 hover:shadow-xl">
            <CardHeader className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-red-600" />
              </div>
              <CardTitle className="text-2xl text-red-800">Répondre au Sondage</CardTitle>
              <CardDescription className="text-gray-600">
                Participez au questionnaire et découvrez les résultats en temps réel
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link to="/questionnaire">
                <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 text-lg">
                  Participer
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <Link to="/results" className="text-purple-600 hover:text-purple-800 font-medium text-lg">
            Voir les résultats actuels →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
