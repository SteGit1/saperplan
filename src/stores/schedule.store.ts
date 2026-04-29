import { defineStore } from 'pinia';
import { scheduleApi } from '@/services/api/schedule.api';
import { createId } from '@/services/api/mockApi';
import type {
  OptimizationStatus,
  ScheduleLesson,
  ScheduleVersion,
  ScheduleViewMode,
} from '@/types/domain';

interface OptimizationState {
  status: OptimizationStatus;
  progress: number;
  stage: string;
  issues: string[];
  qualityScore: number;
}

let optimizationTimer: number | null = null;

export const useScheduleStore = defineStore('schedule', {
  state: () => ({
    loaded: false,
    versions: [] as ScheduleVersion[],
    lessons: [] as ScheduleLesson[],
    activeVersionId: 'version-published',
    viewMode: 'group' as ScheduleViewMode,
    selectedEntityId: 'group-6a-info-1',
    optimization: {
      status: 'idle',
      progress: 0,
      stage: 'Не запущено',
      issues: ['Конфликт кабинета 104 во вторник на 5 уроке'],
      qualityScore: 91,
    } as OptimizationState,
  }),

  getters: {
    activeVersion: (state) =>
      state.versions.find((version) => version.id === state.activeVersionId) ?? state.versions[0],
    activeLessons: (state) =>
      state.lessons.filter((lesson) => lesson.scheduleVersionId === state.activeVersionId),
    conflictLessons: (state) =>
      state.lessons.filter(
        (lesson) => lesson.scheduleVersionId === state.activeVersionId && lesson.status === 'conflict',
      ),
  },

  actions: {
    async load() {
      if (this.loaded) {
        return;
      }

      const response = await scheduleApi.getSchedule();
      this.versions = response.data.versions;
      this.lessons = response.data.lessons;
      this.loaded = true;
    },

    setView(mode: ScheduleViewMode, entityId: string) {
      this.viewMode = mode;
      this.selectedEntityId = entityId;
    },

    setVersion(versionId: string) {
      this.activeVersionId = versionId;
    },

    moveLesson(lessonId: string, targetSlotId: string) {
      const lesson = this.lessons.find((item) => item.id === lessonId);
      if (!lesson) {
        return false;
      }

      lesson.slotId = targetSlotId;
      lesson.status = this.detectConflict(lesson) ? 'conflict' : 'changed';
      this.checkConflicts();
      return lesson.status === 'conflict';
    },

    updateLesson(lesson: ScheduleLesson) {
      const index = this.lessons.findIndex((item) => item.id === lesson.id);
      if (index >= 0) {
        this.lessons.splice(index, 1, { ...lesson, status: this.detectConflict(lesson) ? 'conflict' : 'changed' });
      }
      this.checkConflicts();
    },

    checkConflicts() {
      const activeLessons = this.lessons.filter(
        (lesson) => lesson.scheduleVersionId === this.activeVersionId,
      );

      activeLessons.forEach((lesson) => {
        if (this.detectConflict(lesson)) {
          lesson.status = 'conflict';
        } else if (lesson.status === 'conflict') {
          lesson.status = 'planned';
        }
      });

      const conflicts = activeLessons.filter((lesson) => lesson.status === 'conflict').length;
      this.optimization.issues = conflicts
        ? [`Найдено конфликтов: ${conflicts}`, 'Проверьте пересечение кабинетов и учителей']
        : ['Критических конфликтов не найдено'];
    },

    detectConflict(lesson: ScheduleLesson) {
      return this.lessons.some(
        (item) =>
          item.id !== lesson.id &&
          item.scheduleVersionId === lesson.scheduleVersionId &&
          item.slotId === lesson.slotId &&
          (item.teacherId === lesson.teacherId || item.roomId === lesson.roomId),
      );
    },

    startOptimization(hasWorkload: boolean) {
      if (!hasWorkload) {
        this.optimization = {
          status: 'error',
          progress: 0,
          stage: 'Ошибка расчета',
          issues: ['Невозможно запустить расчет: не заполнена учебная нагрузка'],
          qualityScore: 0,
        };
        return false;
      }

      this.cancelOptimization();
      this.optimization = {
        status: 'running',
        progress: 0,
        stage: 'Подготовка данных',
        issues: ['Проверка расписания запущена в mock-режиме'],
        qualityScore: 0,
      };

      optimizationTimer = window.setInterval(() => {
        this.optimization.progress = Math.min(100, this.optimization.progress + 5);

        if (this.optimization.progress >= 35 && this.optimization.progress < 60) {
          this.optimization.stage = 'Проверка справочников';
        }
        if (this.optimization.progress >= 60 && this.optimization.progress < 85) {
          this.optimization.stage = 'Проверка ограничений';
        }
        if (this.optimization.progress >= 85 && this.optimization.progress < 100) {
          this.optimization.stage = 'Формирование версии расписания';
        }
        if (this.optimization.progress === 100) {
          this.finishOptimization();
        }
      }, 220);

      return true;
    },

    finishOptimization() {
      if (optimizationTimer) {
        window.clearInterval(optimizationTimer);
        optimizationTimer = null;
      }

      const qualityScore = 88 + Math.floor(Math.random() * 9);
      const version: ScheduleVersion = {
        id: createId('version'),
        title: `Автоматическая версия от ${new Intl.DateTimeFormat('ru-RU').format(new Date())}`,
        status: 'generated',
        qualityScore,
        createdAt: new Date().toISOString(),
      };

      this.versions.unshift(version);
      this.activeVersionId = version.id;
      this.lessons.push(
        ...this.lessons
          .filter((lesson) => lesson.scheduleVersionId === 'version-published')
          .map((lesson) => ({
            ...lesson,
            id: createId('lesson'),
            scheduleVersionId: version.id,
            status: lesson.status === 'conflict' ? 'changed' : lesson.status,
          })),
      );
      this.optimization = {
        status: 'completed',
        progress: 100,
        stage: 'Расписание сформировано',
        issues: ['Новая версия создана', 'Критических конфликтов не обнаружено'],
        qualityScore,
      };
    },

    cancelOptimization() {
      if (optimizationTimer) {
        window.clearInterval(optimizationTimer);
        optimizationTimer = null;
      }

      if (this.optimization.status === 'running') {
        this.optimization.status = 'idle';
        this.optimization.stage = 'Расчет отменен';
      }
    },
  },
});
