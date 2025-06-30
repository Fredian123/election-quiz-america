
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Vote, SquareCheck } from "lucide-react";
import { Link } from "react-router-dom";

const CreateQuestionnaire = () => {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    { id: 1, text: "", options: ["", ""] }
  ]);
  const { toast } = useToast();

  const addQuestion = () => {
    setQuestions([...questions, { 
      id: questions.length + 1, 
      text: "", 
      options: ["", ""] 
    }]);
  };

  const updateQuestion = (id: number, text: string) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, text } : q));
  };

  const updateOption = (questionId: number, optionIndex: number, value: string) => {
    setQuestions(questions.map(q => 
      q.id === questionId 
        ? { ...q, options: q.options.map((opt, idx) => idx === optionIndex ? value : opt) }
        : q
    ));
  };

  const addOption = (questionId: number) => {
    setQuestions(questions.map(q => 
      q.id === questionId 
        ? { ...q, options: [...q.options, ""] }
        : q
    ));
  };

  const saveQuestionnaire = () => {
    if (!title.trim()) {
      toast({
        title: "Erreur",
        description: "Veuillez saisir un titre pour le questionnaire",
        variant: "destructive"
      });
      return;
    }

    // Sauvegarder dans localStorage pour cette démo
    const questionnaire = {
      id: Date.now(),
      title,
      questions: questions.filter(q => q.text.trim() && q.options.some(opt => opt.trim()))
    };
    
    localStorage.setItem('election-questionnaire', JSON.stringify(questionnaire));
    
    toast({
      title: "Succès !",
      description: "Questionnaire créé avec succès"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-red-600 p-3 rounded-full">
                <SquareCheck className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
              Créer un Questionnaire
            </h1>
            <Link to="/" className="text-blue-600 hover:text-blue-800">
              ← Retour à l'accueil
            </Link>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Informations du Questionnaire</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Titre du questionnaire</Label>
                  <Input
                    id="title"
                    placeholder="Ex: Prédictions Élection Présidentielle 2024"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {questions.map((question, index) => (
              <Card key={question.id} className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="text-lg">Question {index + 1}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Texte de la question</Label>
                      <Input
                        placeholder="Ex: Qui pensez-vous va gagner l'élection ?"
                        value={question.text}
                        onChange={(e) => updateQuestion(question.id, e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label>Options de réponse</Label>
                      <div className="space-y-2 mt-2">
                        {question.options.map((option, optionIndex) => (
                          <Input
                            key={optionIndex}
                            placeholder={`Option ${optionIndex + 1}`}
                            value={option}
                            onChange={(e) => updateOption(question.id, optionIndex, e.target.value)}
                          />
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addOption(question.id)}
                          className="w-full"
                        >
                          + Ajouter une option
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={addQuestion}>
              + Ajouter une question
            </Button>
            
            <div className="space-x-4">
              <Button variant="outline" asChild>
                <Link to="/">Annuler</Link>
              </Button>
              <Button 
                onClick={saveQuestionnaire}
                className="bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700"
              >
                Créer le Questionnaire
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateQuestionnaire;
