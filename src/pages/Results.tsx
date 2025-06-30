
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Vote } from "lucide-react";
import { Link } from "react-router-dom";

interface Answer {
  id: number;
  questionnaireId: number;
  answers: Record<number, string>;
  timestamp: string;
}

interface QuestionnaireData {
  id: number;
  title: string;
  questions: Array<{
    id: number;
    text: string;
    options: string[];
  }>;
}

const Results = () => {
  const [questionnaire, setQuestionnaire] = useState<QuestionnaireData | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState(0);

  const COLORS = ['#2563eb', '#dc2626', '#7c3aed', '#059669', '#ea580c'];

  useEffect(() => {
    // Charger le questionnaire et les réponses
    const savedQuestionnaire = localStorage.getItem('election-questionnaire');
    const savedAnswers = JSON.parse(localStorage.getItem('election-answers') || '[]');
    
    if (savedQuestionnaire) {
      setQuestionnaire(JSON.parse(savedQuestionnaire));
    } else {
      // Questionnaire par défaut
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
    
    setAnswers(savedAnswers);
  }, []);

  const getQuestionResults = (questionId: number) => {
    if (!questionnaire) return [];
    
    const question = questionnaire.questions.find(q => q.id === questionId);
    if (!question) return [];

    const results: Record<string, number> = {};
    
    // Initialiser toutes les options à 0
    question.options.forEach(option => {
      if (option.trim()) {
        results[option] = 0;
      }
    });

    // Compter les réponses
    answers.forEach(answer => {
      const userAnswer = answer.answers[questionId];
      if (userAnswer && results.hasOwnProperty(userAnswer)) {
        results[userAnswer]++;
      }
    });

    return Object.entries(results).map(([option, count]) => ({
      option,
      count,
      percentage: answers.length > 0 ? Math.round((count / answers.length) * 100) : 0
    }));
  };

  if (!questionnaire) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <p>Chargement des résultats...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentResults = getQuestionResults(questionnaire.questions[selectedQuestion].id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-red-600 p-3 rounded-full">
                <Vote className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
              Résultats du Sondage
            </h1>
            <p className="text-gray-600 mb-4">{questionnaire.title}</p>
            <p className="text-lg font-medium text-gray-800">
              {answers.length} réponse{answers.length !== 1 ? 's' : ''} collectée{answers.length !== 1 ? 's' : ''}
            </p>
            <Link to="/" className="text-blue-600 hover:text-blue-800">
              ← Retour à l'accueil
            </Link>
          </div>

          {answers.length === 0 ? (
            <Card className="text-center">
              <CardContent className="p-8">
                <p className="text-gray-600 mb-4">Aucune réponse collectée pour le moment.</p>
                <Button asChild>
                  <Link to="/questionnaire">Être le premier à répondre</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Sélection de question */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2 justify-center">
                  {questionnaire.questions.map((question, index) => (
                    <Button
                      key={question.id}
                      variant={selectedQuestion === index ? "default" : "outline"}
                      onClick={() => setSelectedQuestion(index)}
                      className={selectedQuestion === index ? "bg-gradient-to-r from-blue-600 to-red-600" : ""}
                    >
                      Question {index + 1}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Résultats de la question sélectionnée */}
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {questionnaire.questions[selectedQuestion].text}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={currentResults}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="option" 
                          angle={-45}
                          textAnchor="end"
                          height={100}
                          fontSize={12}
                        />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#2563eb" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Répartition en %</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={currentResults}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ option, percentage }) => `${option}: ${percentage}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                        >
                          {currentResults.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Tableau détaillé */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Résultats détaillés</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentResults.map((result, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <span className="font-medium">{result.option}</span>
                        <div className="flex items-center space-x-4">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-600 to-red-600 h-2 rounded-full"
                              style={{ width: `${result.percentage}%` }}
                            ></div>
                          </div>
                          <span className="font-bold text-lg w-16 text-right">
                            {result.count} ({result.percentage}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="text-center mt-8">
                <Button asChild className="bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700">
                  <Link to="/questionnaire">Participer au sondage</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;
