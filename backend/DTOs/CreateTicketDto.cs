using System.ComponentModel.DataAnnotations;
using TicketSystem.Api.Enums;

namespace TicketSystem.Api.DTOs;

public class CreateTicketDto
{
    [Required(ErrorMessage = "Title is required.")]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "Description is required.")]
    public string Description { get; set; } = string.Empty;

    [Required(ErrorMessage = "Priority is required.")]
    [EnumDataType(typeof(TicketPriority),
        ErrorMessage = "Invalid priority.")]
    public TicketPriority? Priority { get; set; }
}