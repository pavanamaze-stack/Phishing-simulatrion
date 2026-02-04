"use client";

import { useMemo, useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  RiskQuestion,
  RiskQuestionCard
} from "@/components/RiskQuestionCard";
import { RiskAssessmentProgress } from "@/components/RiskAssessmentProgress";
import { RiskAssessmentResultCard } from "@/components/RiskAssessmentResultCard";
import { useNotifications } from "@/components/NotificationContext";

const questions: RiskQuestion[] = [
  {
    id: "network-segmentation",
    category: "Network Security",
    text: "How segmented is your internal network?",
    info: "Network segmentation limits the blast radius of successful attacks.",
    options: [
      {
        id: "net-1",
        label: "Highly segmented with strict access controls",
        description: "Separate zones for users, servers, and critical assets.",
        value: 0
      },
      {
        id: "net-2",
        label: "Partially segmented",
        description: "Some separation for sensitive systems, but not consistent.",
        value: 1
      },
      {
        id: "net-3",
        label: "Flat network",
        description: "Most devices share the same network segment.",
        value: 2
      }
    ]
  },
  {
    id: "password-policy",
    category: "Password Management",
    text: "How strong are your password policies?",
    options: [
      {
        id: "pwd-1",
        label: "Strong policies with MFA enforced",
        description: "Long passwords, rotation, and MFA for key systems.",
        value: 0
      },
      {
        id: "pwd-2",
        label: "Standard policies without MFA",
        description: "Reasonable complexity but inconsistent MFA usage.",
        value: 1
      },
      {
        id: "pwd-3",
        label: "Weak or ad-hoc policies",
        description: "Simple passwords allowed, no MFA requirement.",
        value: 2
      }
    ]
  },
  {
    id: "phishing-training",
    category: "User Awareness",
    text: "How often do employees receive phishing awareness training?",
    options: [
      {
        id: "phish-1",
        label: "Quarterly campaigns with simulations",
        value: 0
      },
      {
        id: "phish-2",
        label: "Annual training only",
        value: 1
      },
      {
        id: "phish-3",
        label: "Rarely or never",
        value: 2
      }
    ]
  },
  {
    id: "device-management",
    category: "Endpoint Security",
    text: "How are laptops and mobile devices managed?",
    options: [
      {
        id: "dev-1",
        label: "Managed via MDM/EDR with enforced policies",
        value: 0
      },
      {
        id: "dev-2",
        label: "Partially managed, some unmanaged devices",
        value: 1
      },
      {
        id: "dev-3",
        label: "Mostly unmanaged with minimal controls",
        value: 2
      }
    ]
  },
  {
    id: "incident-response",
    category: "Incident Response",
    text: "How mature is your incident response process?",
    options: [
      {
        id: "ir-1",
        label: "Documented, tested plan with clear roles",
        value: 0
      },
      {
        id: "ir-2",
        label: "Plan exists but rarely tested",
        value: 1
      },
      {
        id: "ir-3",
        label: "No formal plan in place",
        value: 2
      }
    ]
  }
];

export default function RiskAssessmentPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | undefined>();
  const [result, setResult] = useState<{
    scorePercent: number;
    level: "Low" | "Medium" | "High";
  } | null>(null);

  const totalQuestions = questions.length;

  const currentQuestion = questions[currentIndex];
  const { notifyWarning, notifySuccess } = useNotifications();

  const handleChange = (optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId
    }));
    setError(undefined);
  };

  const goNext = () => {
    if (!answers[currentQuestion.id]) {
      setError("Please select an answer to continue.");
      notifyWarning("Incomplete assessment. Please answer the current question.");
      return;
    }
    setError(undefined);
    setCurrentIndex((prev) =>
      prev < totalQuestions - 1 ? prev + 1 : prev
    );
  };

  const goPrev = () => {
    setError(undefined);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const calculateScore = useMemo(() => {
    return () => {
      const maxScore = totalQuestions * 2;
      let rawScore = 0;

      questions.forEach((q) => {
        const selectedId = answers[q.id];
        const option = q.options.find((opt) => opt.id === selectedId);
        if (option) {
          rawScore += option.value;
        }
      });

      const percent = Math.round((rawScore / maxScore) * 100);
      let level: "Low" | "Medium" | "High";
      if (percent <= 33) level = "Low";
      else if (percent <= 66) level = "Medium";
      else level = "High";

      return { percent, level };
    };
  }, [answers, totalQuestions]);

  const handleSubmit = () => {
    if (!answers[currentQuestion.id]) {
      setError("Please select an answer to continue.");
      notifyWarning("Incomplete assessment. Please answer the current question.");
      return;
    }
    const { percent, level } = calculateScore();
    setResult({
      scorePercent: percent,
      level
    });
    setError(undefined);
    notifySuccess(
      `Assessment submitted. Overall risk level: ${level} (${percent}%).`
    );
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIndex(0);
    setError(undefined);
    setResult(null);
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          <section>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Cybersecurity Risk Assessment
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Answer a short set of questions to estimate your organization&apos;s
              human and technical cyber risk. This module uses mock scoring for
              demonstration only.
            </p>
          </section>

          <section className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
            <RiskAssessmentProgress
              currentIndex={currentIndex}
              totalQuestions={totalQuestions}
            />
            <RiskQuestionCard
              question={currentQuestion}
              selectedOptionId={answers[currentQuestion.id]}
              onChange={handleChange}
              onPrev={goPrev}
              onNext={goNext}
              isFirst={currentIndex === 0}
              isLast={currentIndex === totalQuestions - 1}
              onSubmit={handleSubmit}
              error={error}
            />
          </section>

          {result && (
            <RiskAssessmentResultCard
              scorePercent={result.scorePercent}
              level={result.level}
              onRetake={handleRetake}
            />
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

