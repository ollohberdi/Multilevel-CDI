import React, { useState, useEffect } from 'react';
import {
  Award,
  Search,
  Trash2,
  Eye,
  X,
  FileText,
  Sparkles,
  Image as ImageIcon,
  Calendar,
  BookOpen,
  Headphones,
  PenTool,
  Mic,
} from 'lucide-react';
import {
  ReadingPartNumber,
  StudentCertificateResult,
  TestEvaluationSummary,
} from '../types/exam';
import { FullReadingMockExam } from '../data/readingTests';
import { INITIAL_STUDENT_RESULTS } from '../data/studentResults';
import { formatTimer } from '../utils/scoring';

interface StudentResultsHubProps {
  attempts: TestEvaluationSummary[];
  fullMockExams: FullReadingMockExam[];
  onStartPartByNumber: (partNumber: ReadingPartNumber) => void;
  onStartFullTest: (exam?: FullReadingMockExam) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
  onClearHistory: () => void;
}

export const StudentResultsHub: React.FC<StudentResultsHubProps> = ({
  attempts,
  fullMockExams,
  onStartPartByNumber,
  onStartFullTest,
  onReviewAttempt,
  onClearHistory,
}) => {
  const [subTab, setSubTab] = useState<'students' | 'my_history'>('students');
  const [studentResults, setStudentResults] = useState<
    StudentCertificateResult[]
  >(INITIAL_STUDENT_RESULTS);
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'C1' | 'B2' | 'B1'>(
    'ALL'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Full-screen certificate preview modal
  const [previewStudent, setPreviewStudent] =
    useState<StudentCertificateResult | null>(null);

  // Ensure official student results stay synced with INITIAL_STUDENT_RESULTS
  useEffect(() => {
    setStudentResults(INITIAL_STUDENT_RESULTS);
  }, []);

  const filteredResults = studentResults.filter((item) => {
    if (levelFilter !== 'ALL' && item.cefrLevel !== levelFilter) return false;
    if (
      searchQuery.trim() &&
      !item.studentName.toLowerCase().includes(searchQuery.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const c1Count = studentResults.filter((s) => s.cefrLevel === 'C1').length;
  const b2Count = studentResults.filter((s) => s.cefrLevel === 'B2').length;
  const topScore =
    studentResults.length > 0
      ? Math.max(...studentResults.map((s) => s.overallScore))
      : 0;
  const avgScore =
    studentResults.length > 0
      ? Math.round(
          studentResults.reduce((acc, s) => acc + s.overallScore, 0) /
            studentResults.length
        )
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Top Header & Sub-tab Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
            <Award className="w-4 h-4" />
            <span>Official Uzbekistan National Multilevel (CEFR) Results</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Student Results & Certificate Hall of Fame
          </h1>
          <p className="text-sm text-slate-600">
            Verified Uzbekistan National Multilevel (CEFR) student certificates and section scores, plus your personal practice test history.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => setSubTab('students')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                subTab === 'students'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Students&apos; Results ({studentResults.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('my_history')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                subTab === 'my_history'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              My Practice History ({attempts.length})
            </button>
          </div>
        </div>
      </div>

      {subTab === 'students' ? (
        <>
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <span className="text-xs font-medium text-slate-500 block">
                Total Verified Certificates
              </span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block font-mono-tabular">
                {studentResults.length}
              </span>
            </div>
            <div className="bg-white border border-emerald-200 rounded-xl p-4">
              <span className="text-xs font-semibold text-emerald-700 block">
                CEFR C1 Certificates (65–75)
              </span>
              <span className="text-2xl font-extrabold text-emerald-700 mt-1 block font-mono-tabular">
                {c1Count}
              </span>
            </div>
            <div className="bg-white border border-blue-200 rounded-xl p-4">
              <span className="text-xs font-semibold text-blue-700 block">
                CEFR B2 Certificates (51–64)
              </span>
              <span className="text-2xl font-extrabold text-blue-700 mt-1 block font-mono-tabular">
                {b2Count}
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <span className="text-xs font-medium text-slate-500 block">
                Highest / Avg Overall Score
              </span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block font-mono-tabular">
                {topScore}/75{' '}
                <span className="text-xs font-semibold text-slate-500">
                  (avg {avgScore})
                </span>
              </span>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', 'C1', 'B2', 'B1'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {lvl === 'ALL' ? 'All Levels' : `CEFR ${lvl}`}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student name..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 text-slate-900"
              />
            </div>
          </div>

          {/* Student Results Grid */}
          {filteredResults.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
              <Award className="w-10 h-10 text-blue-600 mx-auto" />
              <h2 className="text-base font-bold text-slate-900">
                No Matching Student Certificates Found
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try clearing your search query or switching the CEFR level filter above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResults.map((student) => {
                const isC1 = student.cefrLevel === 'C1';
                const isB2 = student.cefrLevel === 'B2';
                return (
                  <div
                    key={student.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs hover:border-slate-300 transition-all"
                  >
                    <div>
                      {/* Certificate Image Banner */}
                      {student.certificateImageUrl ? (
                        <div className="relative h-52 bg-slate-900 overflow-hidden group">
                          <img
                            src={student.certificateImageUrl}
                            alt={`${student.studentName} Certificate`}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          />
                          <button
                            type="button"
                            onClick={() => setPreviewStudent(student)}
                            className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-semibold text-white cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View Full Certificate</span>
                          </button>
                        </div>
                      ) : null}

                      <div className="p-5 space-y-4">
                        {/* Header: Name + Overall Badge */}
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-base font-bold text-slate-900 leading-snug">
                              {student.studentName}
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              <span>{student.examDate}</span>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                                isC1
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : isB2
                                  ? 'bg-blue-50 text-blue-800 border border-blue-200'
                                  : 'bg-amber-50 text-amber-800 border border-amber-200'
                              }`}
                            >
                              <Sparkles className="w-3 h-3" />
                              <span>CEFR {student.cefrLevel}</span>
                            </span>
                            <div className="text-xs font-semibold text-slate-500 mt-1 font-mono-tabular">
                              Overall:{' '}
                              <span className="text-slate-900 font-extrabold">
                                {student.overallScore}/75
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* 4-Section Breakdown Grid */}
                        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                              <Headphones className="w-3.5 h-3.5 text-blue-600" />
                              <span>Listening</span>
                            </div>
                            <span className="text-xs font-extrabold text-slate-900 font-mono-tabular">
                              {student.listeningScore}/75
                            </span>
                          </div>

                          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Reading</span>
                            </div>
                            <span className="text-xs font-extrabold text-slate-900 font-mono-tabular">
                              {student.readingScore}/75
                            </span>
                          </div>

                          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                              <PenTool className="w-3.5 h-3.5 text-amber-600" />
                              <span>Writing</span>
                            </div>
                            <span className="text-xs font-extrabold text-slate-900 font-mono-tabular">
                              {student.writingScore}/75
                            </span>
                          </div>

                          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                              <Mic className="w-3.5 h-3.5 text-purple-600" />
                              <span>Speaking</span>
                            </div>
                            <span className="text-xs font-extrabold text-slate-900 font-mono-tabular">
                              {student.speakingScore}/75
                            </span>
                          </div>
                        </div>

                        {student.teacherNote ? (
                          <p className="text-xs text-slate-600 bg-slate-50/80 border-l-2 border-blue-600 pl-3 py-1.5 italic leading-relaxed">
                            {student.teacherNote}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Card Footer: View Certificate Only */}
                    <div className="px-5 py-3 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-500">
                        Official Multilevel Certificate
                      </span>

                      {student.certificateImageUrl ? (
                        <button
                          type="button"
                          onClick={() => setPreviewStudent(student)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* My Practice Test History Sub-tab */
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              My Completed Reading CDI Practice Tests
            </h2>
            {attempts.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Practice History</span>
              </button>
            )}
          </div>

          {attempts.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4">
              <FileText className="w-8 h-8 text-slate-400 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">
                  No Practice Tests Completed on This Device Yet
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Complete a Reading Part test (Parts 1–5) or a Full 35-Question Reading test to see your Multilevel scaled score and detailed answer explanations here.
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onStartPartByNumber(1)}
                  className="px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Start Part 1 Practice
                </button>
                <button
                  type="button"
                  onClick={() => onStartFullTest(fullMockExams[0])}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Start Full Reading Test
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-5">Test Title</th>
                      <th className="py-3.5 px-5">Mode</th>
                      <th className="py-3.5 px-5 text-right">Raw Score</th>
                      <th className="py-3.5 px-5 text-right">
                        Multilevel Scale
                      </th>
                      <th className="py-3.5 px-5">CEFR Band</th>
                      <th className="py-3.5 px-5 text-right">Time Spent</th>
                      <th className="py-3.5 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {attempts.map((attempt) => (
                      <tr
                        key={attempt.id}
                        className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-semibold text-slate-900">
                          {attempt.title}
                        </td>
                        <td className="py-3.5 px-5 text-xs text-slate-600">
                          {attempt.mode === 'full_test'
                            ? 'Full Reading Exam (Parts 1–5)'
                            : 'Single Part Practice'}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono-tabular font-semibold text-slate-900">
                          {attempt.correctCount} / {attempt.totalQuestions} (
                          {attempt.percentage}%)
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono-tabular font-bold text-blue-700">
                          {attempt.scaledScore} / 75
                        </td>
                        <td className="py-3.5 px-5 font-mono-tabular font-semibold text-slate-800">
                          CEFR {attempt.cefrLevel}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono-tabular text-xs text-slate-500">
                          {formatTimer(attempt.elapsedSeconds)}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => onReviewAttempt(attempt)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Review Answers</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Full-Screen Certificate Lightbox Modal (Read-Only) */}
      {previewStudent && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewStudent(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold">
                  {previewStudent.studentName} · CEFR {previewStudent.cefrLevel}{' '}
                  ({previewStudent.overallScore}/75)
                </h3>
                <p className="text-xs text-slate-300">
                  Listening {previewStudent.listeningScore} · Reading{' '}
                  {previewStudent.readingScore} · Writing{' '}
                  {previewStudent.writingScore} · Speaking{' '}
                  {previewStudent.speakingScore}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewStudent(null)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {previewStudent.certificateImageUrl ? (
              <div className="bg-slate-950 max-h-[75vh] overflow-auto flex items-center justify-center p-4">
                <img
                  src={previewStudent.certificateImageUrl}
                  alt={`${previewStudent.studentName} Certificate`}
                  className="max-h-[70vh] w-auto object-contain rounded-lg"
                />
              </div>
            ) : (
              <div className="p-12 text-center text-sm text-slate-500 flex flex-col items-center gap-2">
                <ImageIcon className="w-8 h-8 text-slate-400" />
                <span>No certificate image attached for this result.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
