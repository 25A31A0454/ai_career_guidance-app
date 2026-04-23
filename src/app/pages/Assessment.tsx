import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Checkbox } from "../components/ui/checkbox";
import { Progress } from "../components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { StudentProfile } from "../types/career";

const interestOptions = [
  "Technology & Coding",
  "Mathematics",
  "Science & Research",
  "Business & Finance",
  "Design & Creativity",
  "Medicine & Healthcare",
  "Teaching & Education",
  "Sports & Fitness"
];

const strengthOptions = [
  "Problem Solving",
  "Analytical Thinking",
  "Creativity",
  "Communication",
  "Leadership",
  "Teamwork",
  "Technical Skills",
  "Time Management"
];

export function Assessment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  
  const [profile, setProfile] = useState<StudentProfile>({
    currentClass: "",
    stream: "",
    interests: [],
    strengths: [],
    subjects: [],
    careerGoal: ""
  });

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Save to localStorage and navigate to results
      localStorage.setItem("studentProfile", JSON.stringify(profile));
      navigate("/results");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate("/");
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return profile.currentClass !== "";
      case 2:
        return profile.interests.length > 0;
      case 3:
        return profile.strengths.length > 0;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const toggleInterest = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const toggleStrength = (strength: string) => {
    setProfile(prev => ({
      ...prev,
      strengths: prev.strengths.includes(strength)
        ? prev.strengths.filter(s => s !== strength)
        : [...prev.strengths, strength]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Step {step} of {totalSteps}</span>
            <span className="text-gray-600">{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
          <Progress value={(step / totalSteps) * 100} />
        </div>

        <Card className="p-8">
          {/* Step 1: Current Education Level */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">What's your current education level?</h2>
                <p className="text-gray-600">This helps us create a personalized roadmap for you</p>
              </div>
              
              <RadioGroup
                value={profile.currentClass}
                onValueChange={(value) => setProfile({ ...profile, currentClass: value })}
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-4 border-2 rounded-lg hover:border-blue-500 cursor-pointer">
                    <RadioGroupItem value="10th" id="10th" />
                    <Label htmlFor="10th" className="cursor-pointer flex-1">
                      <div className="font-semibold">10th Class</div>
                      <div className="text-sm text-gray-600">Planning for intermediate stream</div>
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 border-2 rounded-lg hover:border-blue-500 cursor-pointer">
                    <RadioGroupItem value="Intermediate" id="intermediate" />
                    <Label htmlFor="intermediate" className="cursor-pointer flex-1">
                      <div className="font-semibold">Intermediate (11th/12th)</div>
                      <div className="text-sm text-gray-600">Currently in 11th or 12th class</div>
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 border-2 rounded-lg hover:border-blue-500 cursor-pointer">
                    <RadioGroupItem value="B.Tech" id="btech" />
                    <Label htmlFor="btech" className="cursor-pointer flex-1">
                      <div className="font-semibold">B.Tech (Engineering)</div>
                      <div className="text-sm text-gray-600">1st, 2nd, 3rd, or 4th year</div>
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 border-2 rounded-lg hover:border-blue-500 cursor-pointer">
                    <RadioGroupItem value="Other" id="other" />
                    <Label htmlFor="other" className="cursor-pointer flex-1">
                      <div className="font-semibold">Other Degree</div>
                      <div className="text-sm text-gray-600">BSc, BCom, BBA, etc.</div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>

              {(profile.currentClass === "Intermediate" || profile.currentClass === "10th") && (
                <div className="space-y-3 mt-6">
                  <Label>Choose your stream (or planning to choose)</Label>
                  <RadioGroup
                    value={profile.stream}
                    onValueChange={(value) => setProfile({ ...profile, stream: value })}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="MPC" id="mpc" />
                        <Label htmlFor="mpc" className="cursor-pointer">
                          MPC (Maths, Physics, Chemistry) - Engineering
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="BiPC" id="bipc" />
                        <Label htmlFor="bipc" className="cursor-pointer">
                          BiPC (Biology, Physics, Chemistry) - Medical
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="MEC" id="mec" />
                        <Label htmlFor="mec" className="cursor-pointer">
                          MEC (Maths, Economics, Commerce) - Commerce/CA
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="CEC" id="cec" />
                        <Label htmlFor="cec" className="cursor-pointer">
                          CEC (Commerce, Economics, Civics)
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Interests */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">What are you interested in?</h2>
                <p className="text-gray-600">Select all that apply (at least one)</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {interestOptions.map((interest) => (
                  <div
                    key={interest}
                    className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      profile.interests.includes(interest)
                        ? 'border-blue-500 bg-blue-50'
                        : 'hover:border-gray-400'
                    }`}
                    onClick={() => toggleInterest(interest)}
                  >
                    <Checkbox
                      checked={profile.interests.includes(interest)}
                      onCheckedChange={() => toggleInterest(interest)}
                    />
                    <Label className="cursor-pointer">{interest}</Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Strengths */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">What are your strengths?</h2>
                <p className="text-gray-600">Select your top strengths (at least one)</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {strengthOptions.map((strength) => (
                  <div
                    key={strength}
                    className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      profile.strengths.includes(strength)
                        ? 'border-blue-500 bg-blue-50'
                        : 'hover:border-gray-400'
                    }`}
                    onClick={() => toggleStrength(strength)}
                  >
                    <Checkbox
                      checked={profile.strengths.includes(strength)}
                      onCheckedChange={() => toggleStrength(strength)}
                    />
                    <Label className="cursor-pointer">{strength}</Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Career Goal (Optional) */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Any specific career goal? (Optional)</h2>
                <p className="text-gray-600">If you have something in mind, let us know!</p>
              </div>
              
              <div className="space-y-3">
                <RadioGroup
                  value={profile.careerGoal}
                  onValueChange={(value) => setProfile({ ...profile, careerGoal: value })}
                >
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="high-salary" id="high-salary" />
                      <Label htmlFor="high-salary" className="cursor-pointer">
                        Focus on high salary opportunities (₹15+ LPA)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="passion" id="passion" />
                      <Label htmlFor="passion" className="cursor-pointer">
                        Follow my passion and interests
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="entrepreneurship" id="entrepreneurship" />
                      <Label htmlFor="entrepreneurship" className="cursor-pointer">
                        Want to start my own business/startup
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="research" id="research" />
                      <Label htmlFor="research" className="cursor-pointer">
                        Interested in research and higher studies
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="balanced" id="balanced" />
                      <Label htmlFor="balanced" className="cursor-pointer">
                        Balanced approach - good salary + work-life balance
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={handleBack}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!isStepValid()}
            >
              {step === totalSteps ? "Get My Roadmap" : "Next"}
              {step < totalSteps && <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
