const AuditLog = require('../models/AuditLog');

exports.logAudit = async ({ actor, action, entityType, entityId, entityLabel, metadata }) => {
  try {
    await AuditLog.create({
      actor: actor
        ? {
            user: actor._id,
            name: actor.name,
            email: actor.email,
            role: actor.role
          }
        : undefined,
      action,
      entityType,
      entityId: entityId ? String(entityId) : undefined,
      entityLabel,
      metadata
    });
  } catch (error) {
    console.error('Audit log failed:', error.message);
  }
};
