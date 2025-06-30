
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Vote } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface Question {
  id: number;
  text: string;
  options: string[];
}

interface QuestionnaireData {
  id: number;
  title: string;
  questions: Question[];
}

const Questionnaire = () => {
  const [questionnaire, setQuestionnaire] = useState<QuestionnaireData | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Charger le questionnaire depuis localStorage
    const savedQuestionnaire = localStorage.getItem('election-questionnaire');
    if (savedQuestionnaire) {
      setQuestionnaire(JSON.parse(savedQuestionnaire));
    } else {
      // Questionnaire par défaut si aucun n'est créé
      const defaultQuestionnaire = {
        id: 1,
        title: "Prédictions Élection Présidentielle 2024",
        questions: [
          {
            id: 1,
            text: "Qui pensez-vous va gagner l'élection présidentielle ?",
            options: ["Donald Trump", "Joe Biden", "Candidat Républicain", "Candidat Démocrate"]
          },
          {
            id: 2,
            text: "Quel sera le pourcentage de participation ?",
            options: ["Moins de 60%", "60-65%", "65-70%", "Plus de 70%"]
          },
          {
            id: 3,
            text: "Quel parti contrôlera le Sénat ?",
            options: ["Républicains", "Démocrates", "Partagé 50-50"]
          }
        ]
      };
      setQuestionnaire(defaultQuestionnaire);
    }
  }, []);

  const handleAnswerChange = (questionId: number, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const nextQuestion = () => {
    if (questionnaire && currentQuestion < questionnaire.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitAnswers = () => {
    if (!questionnaire) return;

    // Vérifier que toutes les questions ont une réponse
    const unansweredQuestions = questionnaire.questions.filter(q => !answers[q.id]);
    if (unansweredQuestions.length > 0) {
      toast({
        title: "Questions manquantes",
        description: "Veuillez répondre à toutes les questions",
        variant: "destructive"
      });
      return;
    }

    // Sauvegarder les réponses dans localStorage
    const existingAnswers = JSON.parse(localStorage.getItem('election-answers') || '[]');
    const newAnswer = {
      id: Date.now(),
      questionnaireId: questionnaire.id,
      answers,
      timestamp: new Date().toISOString()
    };
    existingAnswers.push(newAnswer);
    localStorage.setItem('election-answers', JSON.stringify(existingAnswers));

    toast({
      title: "Merci !",
      description: "Vos réponses ont été enregistrées"
    });

    navigate('/results');
  };

  if (!questionnaire) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <p>Chargement du questionnaire...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = questionnaire.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questionnaire.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-red-600 p-3 rounded-full">
                <Vote className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
              {questionnaire.title}
            </h1>
            <Link to="/" className="text-blue-600 hover:text-blue-800">
              ← Retour à l'accueil
            </Link>
          </div>

          {/* Barre de progression */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestion + 1} sur {questionnaire.questions.length}</span>
              <span>{Math.round(progress)}% complété</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-600 to-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-xl">{currentQ.text}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={answers[currentQ.id] || ""}
                onValueChange={(value) => handleAnswerChange(currentQ.id, value)}
              >
                {currentQ.options.filter(option => option.trim()).map((option, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="cursor-pointer flex-1">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
            >
              ← Précédent
            </Button>

            {currentQuestion === questionnaire.questions.length - 1 ? (
              <Button
                onClick={submitAnswers}
                disabled={!answers[currentQ.id]}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              >
                Terminer
              </Button>
            ) : (
              <Button
                onClick={nextQuestion}
                disabled={!answers[currentQ.id]}
                className="bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700"
              >
                Suivant →
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;
